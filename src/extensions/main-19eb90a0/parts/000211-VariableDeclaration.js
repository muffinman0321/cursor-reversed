var U = class {
          constructor(e, t) {
            this.specificationVersion = "v1", this.defaultObjectGenerationMode = "json", this.supportsStructuredOutputs = !0, this.modelId = e, this.config = t;
          }
          get provider() {
            return this.config.provider;
          }
          getArgs({
            mode: e,
            maxTokens: t,
            temperature: r,
            stopSequences: n,
            topP: s,
            topK: o,
            presencePenalty: i,
            frequencyPenalty: a,
            seed: u,
            prompt: d,
            providerMetadata: p,
            responseFormat: m
          }) {
            var h, f, g;
            const y = [],
              w = function (e) {
                if (e.startsWith("o")) return e.startsWith("o1-mini") || e.startsWith("o1-preview") ? {
                  isReasoningModel: !0,
                  systemMessageMode: "remove",
                  requiredAutoTruncation: !1
                } : {
                  isReasoningModel: !0,
                  systemMessageMode: "developer",
                  requiredAutoTruncation: !1
                };
                return {
                  isReasoningModel: !1,
                  systemMessageMode: "system",
                  requiredAutoTruncation: !1
                };
              }(this.modelId),
              v = e.type;
            null != o && y.push({
              type: "unsupported-setting",
              setting: "topK"
            }), null != u && y.push({
              type: "unsupported-setting",
              setting: "seed"
            }), null != i && y.push({
              type: "unsupported-setting",
              setting: "presencePenalty"
            }), null != a && y.push({
              type: "unsupported-setting",
              setting: "frequencyPenalty"
            }), null != n && y.push({
              type: "unsupported-setting",
              setting: "stopSequences"
            });
            const {
              messages: _,
              warnings: b
            } = function ({
              prompt: e,
              systemMessageMode: t
            }) {
              const r = [],
                n = [];
              for (const {
                role: s,
                content: o
              } of e) switch (s) {
                case "system":
                  switch (t) {
                    case "system":
                      r.push({
                        role: "system",
                        content: o
                      });
                      break;
                    case "developer":
                      r.push({
                        role: "developer",
                        content: o
                      });
                      break;
                    case "remove":
                      n.push({
                        type: "other",
                        message: "system messages are removed for this model"
                      });
                      break;
                    default:
                      throw new Error(`Unsupported system message mode: ${t}`);
                  }
                  break;
                case "user":
                  r.push({
                    role: "user",
                    content: o.map((e, t) => {
                      var r, n, s, o;
                      switch (e.type) {
                        case "text":
                          return {
                            type: "input_text",
                            text: e.text
                          };
                        case "image":
                          return {
                            type: "input_image",
                            image_url: e.image instanceof URL ? e.image.toString() : `data:${null != (r = e.mimeType) ? r : "image/jpeg"};base64,${(0, c.n_)(e.image)}`,
                            detail: null == (s = null == (n = e.providerMetadata) ? void 0 : n.openai) ? void 0 : s.imageDetail
                          };
                        case "file":
                          if (e.data instanceof URL) throw new l.b8({
                            functionality: "File URLs in user messages"
                          });
                          if ("application/pdf" === e.mimeType) return {
                            type: "input_file",
                            filename: null != (o = e.filename) ? o : `part-${t}.pdf`,
                            file_data: `data:application/pdf;base64,${e.data}`
                          };
                          throw new l.b8({
                            functionality: "Only PDF files are supported in user messages"
                          });
                      }
                    })
                  });
                  break;
                case "assistant":
                  for (const e of o) switch (e.type) {
                    case "text":
                      r.push({
                        role: "assistant",
                        content: [{
                          type: "output_text",
                          text: e.text
                        }]
                      });
                      break;
                    case "tool-call":
                      r.push({
                        type: "function_call",
                        call_id: e.toolCallId,
                        name: e.toolName,
                        arguments: JSON.stringify(e.args)
                      });
                  }
                  break;
                case "tool":
                  for (const e of o) r.push({
                    type: "function_call_output",
                    call_id: e.toolCallId,
                    output: D(e)
                  });
                  break;
                default:
                  throw new Error(`Unsupported role: ${s}`);
              }
              return {
                messages: r,
                warnings: n
              };
            }({
              prompt: d,
              systemMessageMode: w.systemMessageMode
            });
            y.push(...b);
            const S = (0, c.xI)({
                provider: "openai",
                providerOptions: p,
                schema: Z
              }),
              k = null == (h = null == S ? void 0 : S.strictSchemas) || h,
              I = {
                model: this.modelId,
                input: _,
                temperature: r,
                top_p: s,
                max_output_tokens: t,
                ...("json" === (null == m ? void 0 : m.type) && {
                  text: {
                    format: null != m.schema ? {
                      type: "json_schema",
                      strict: k,
                      name: null != (f = m.name) ? f : "response",
                      description: m.description,
                      schema: m.schema
                    } : {
                      type: "json_object"
                    }
                  }
                }),
                metadata: null == S ? void 0 : S.metadata,
                parallel_tool_calls: null == S ? void 0 : S.parallelToolCalls,
                previous_response_id: null == S ? void 0 : S.previousResponseId,
                store: null == S ? void 0 : S.store,
                user: null == S ? void 0 : S.user,
                instructions: null == S ? void 0 : S.instructions,
                ...(w.isReasoningModel && (null != (null == S ? void 0 : S.reasoningEffort) || null != (null == S ? void 0 : S.reasoningSummary)) && {
                  reasoning: {
                    ...(null != (null == S ? void 0 : S.reasoningEffort) && {
                      effort: S.reasoningEffort
                    }),
                    ...(null != (null == S ? void 0 : S.reasoningSummary) && {
                      summary: S.reasoningSummary
                    })
                  }
                }),
                ...(w.requiredAutoTruncation && {
                  truncation: "auto"
                })
              };
            switch (w.isReasoningModel && (null != I.temperature && (I.temperature = void 0, y.push({
              type: "unsupported-setting",
              setting: "temperature",
              details: "temperature is not supported for reasoning models"
            })), null != I.top_p && (I.top_p = void 0, y.push({
              type: "unsupported-setting",
              setting: "topP",
              details: "topP is not supported for reasoning models"
            }))), v) {
              case "regular":
                {
                  const {
                    tools: t,
                    tool_choice: r,
                    toolWarnings: n
                  } = function ({
                    mode: e,
                    strict: t
                  }) {
                    var r;
                    const n = (null == (r = e.tools) ? void 0 : r.length) ? e.tools : void 0,
                      s = [];
                    if (null == n) return {
                      tools: void 0,
                      tool_choice: void 0,
                      toolWarnings: s
                    };
                    const o = e.toolChoice,
                      i = [];
                    for (const e of n) switch (e.type) {
                      case "function":
                        i.push({
                          type: "function",
                          name: e.name,
                          description: e.description,
                          parameters: e.parameters,
                          strict: !!t || void 0
                        });
                        break;
                      case "provider-defined":
                        "openai.web_search_preview" === e.id ? i.push({
                          type: "web_search_preview",
                          search_context_size: e.args.searchContextSize,
                          user_location: e.args.userLocation
                        }) : s.push({
                          type: "unsupported-tool",
                          tool: e
                        });
                        break;
                      default:
                        s.push({
                          type: "unsupported-tool",
                          tool: e
                        });
                    }
                    if (null == o) return {
                      tools: i,
                      tool_choice: void 0,
                      toolWarnings: s
                    };
                    const a = o.type;
                    switch (a) {
                      case "auto":
                      case "none":
                      case "required":
                        return {
                          tools: i,
                          tool_choice: a,
                          toolWarnings: s
                        };
                      case "tool":
                        return "web_search_preview" === o.toolName ? {
                          tools: i,
                          tool_choice: {
                            type: "web_search_preview"
                          },
                          toolWarnings: s
                        } : {
                          tools: i,
                          tool_choice: {
                            type: "function",
                            name: o.toolName
                          },
                          toolWarnings: s
                        };
                      default:
                        {
                          const e = a;
                          throw new l.b8({
                            functionality: `Unsupported tool choice type: ${e}`
                          });
                        }
                    }
                  }({
                    mode: e,
                    strict: k
                  });
                  return {
                    args: {
                      ...I,
                      tools: t,
                      tool_choice: r
                    },
                    warnings: [...y, ...n]
                  };
                }
              case "object-json":
                return {
                  args: {
                    ...I,
                    text: {
                      format: null != e.schema ? {
                        type: "json_schema",
                        strict: k,
                        name: null != (g = e.name) ? g : "response",
                        description: e.description,
                        schema: e.schema
                      } : {
                        type: "json_object"
                      }
                    }
                  },
                  warnings: y
                };
              case "object-tool":
                return {
                  args: {
                    ...I,
                    tool_choice: {
                      type: "function",
                      name: e.tool.name
                    },
                    tools: [{
                      type: "function",
                      name: e.tool.name,
                      description: e.tool.description,
                      parameters: e.tool.parameters,
                      strict: k
                    }]
                  },
                  warnings: y
                };
              default:
                throw new Error(`Unsupported type: ${v}`);
            }
          }
          async doGenerate(e) {
            var t, r, n, s, o, i, a;
            const {
                args: d,
                warnings: p
              } = this.getArgs(e),
              m = this.config.url({
                path: "/responses",
                modelId: this.modelId
              }),
              {
                responseHeaders: f,
                value: g,
                rawValue: y
              } = await (0, c.GU)({
                url: m,
                headers: (0, c.m2)(this.config.headers(), e.headers),
                body: d,
                failedResponseHandler: h,
                successfulResponseHandler: (0, c.cV)(u.Ik({
                  id: u.Yj(),
                  created_at: u.ai(),
                  error: u.Ik({
                    message: u.Yj(),
                    code: u.Yj()
                  }).nullish(),
                  model: u.Yj(),
                  output: u.YO(u.gM("type", [u.Ik({
                    type: u.eu("message"),
                    role: u.eu("assistant"),
                    content: u.YO(u.Ik({
                      type: u.eu("output_text"),
                      text: u.Yj(),
                      annotations: u.YO(u.Ik({
                        type: u.eu("url_citation"),
                        start_index: u.ai(),
                        end_index: u.ai(),
                        url: u.Yj(),
                        title: u.Yj()
                      }))
                    }))
                  }), u.Ik({
                    type: u.eu("function_call"),
                    call_id: u.Yj(),
                    name: u.Yj(),
                    arguments: u.Yj()
                  }), u.Ik({
                    type: u.eu("web_search_call")
                  }), u.Ik({
                    type: u.eu("computer_call")
                  }), u.Ik({
                    type: u.eu("reasoning"),
                    summary: u.YO(u.Ik({
                      type: u.eu("summary_text"),
                      text: u.Yj()
                    }))
                  })])),
                  incomplete_details: u.Ik({
                    reason: u.Yj()
                  }).nullable(),
                  usage: F
                })),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              });
            if (g.error) throw new l.hL({
              message: g.error.message,
              url: m,
              requestBodyValues: d,
              statusCode: 400,
              responseHeaders: f,
              responseBody: y,
              isRetryable: !1
            });
            const w = g.output.filter(e => "message" === e.type).flatMap(e => e.content).filter(e => "output_text" === e.type),
              v = g.output.filter(e => "function_call" === e.type).map(e => ({
                toolCallType: "function",
                toolCallId: e.call_id,
                toolName: e.name,
                args: e.arguments
              })),
              _ = null != (r = null == (t = g.output.find(e => "reasoning" === e.type)) ? void 0 : t.summary) ? r : null;
            return {
              text: w.map(e => e.text).join("\n"),
              sources: w.flatMap(e => e.annotations.map(e => {
                var t, r, n;
                return {
                  sourceType: "url",
                  id: null != (n = null == (r = (t = this.config).generateId) ? void 0 : r.call(t)) ? n : (0, c.$C)(),
                  url: e.url,
                  title: e.title
                };
              })),
              finishReason: N({
                finishReason: null == (n = g.incomplete_details) ? void 0 : n.reason,
                hasToolCalls: v.length > 0
              }),
              toolCalls: v.length > 0 ? v : void 0,
              reasoning: _ ? _.map(e => ({
                type: "text",
                text: e.text
              })) : void 0,
              usage: {
                promptTokens: g.usage.input_tokens,
                completionTokens: g.usage.output_tokens
              },
              rawCall: {
                rawPrompt: void 0,
                rawSettings: {}
              },
              rawResponse: {
                headers: f,
                body: y
              },
              request: {},
              response: {
                id: g.id,
                timestamp: new Date(1e3 * g.created_at),
                modelId: g.model
              },
              providerMetadata: {
                openai: {
                  responseId: g.id,
                  cachedPromptTokens: null != (o = null == (s = g.usage.input_tokens_details) ? void 0 : s.cached_tokens) ? o : null,
                  reasoningTokens: null != (a = null == (i = g.usage.output_tokens_details) ? void 0 : i.reasoning_tokens) ? a : null
                }
              },
              warnings: p
            };
          }
          async doStream(e) {
            const {
                args: t,
                warnings: r
              } = this.getArgs(e),
              {
                responseHeaders: n,
                value: s
              } = await (0, c.GU)({
                url: this.config.url({
                  path: "/responses",
                  modelId: this.modelId
                }),
                headers: (0, c.m2)(this.config.headers(), e.headers),
                body: {
                  ...t,
                  stream: !0
                },
                failedResponseHandler: h,
                successfulResponseHandler: (0, c.Ds)(Y),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              o = this;
            let i = "unknown",
              a = NaN,
              l = NaN,
              u = null,
              d = null,
              p = null;
            const m = {};
            let f = !1;
            const g = (e, t) => {
              if (0 === e.argsText.length || t === e.argsText) return t;
              if (t.startsWith(e.argsText)) {
                const r = t.slice(e.argsText.length);
                if (0 === r.length || e.argsText.endsWith(r)) return e.argsText;
              }
              return t;
            };
            return {
              stream: s.pipeThrough(new TransformStream({
                transform(e, t) {
                  var r, n, s, h, y, w, v, _;
                  if (!e.success) return i = "error", void t.enqueue({
                    type: "error",
                    error: e.error
                  });
                  null != o.config.onResponseEvent && o.config.onResponseEvent(e.rawValue);
                  const b = e.value;
                  if (function (e) {
                    return "response.output_item.added" === e.type;
                  }(b)) "function_call" === b.item.type && (m[b.output_index] = {
                    toolName: b.item.name,
                    toolCallId: b.item.call_id,
                    argsText: b.item.arguments
                  }, b.item.arguments.length > 0 && t.enqueue({
                    type: "tool-call-delta",
                    toolCallType: "function",
                    toolCallId: b.item.call_id,
                    toolName: b.item.name,
                    argsTextDelta: b.item.arguments
                  }));else if (function (e) {
                    return "response.function_call_arguments.delta" === e.type;
                  }(b)) {
                    const e = m[b.output_index];
                    if (null != e) {
                      const r = ((e, t) => 0 === t.length ? "" : 0 === e.argsText.length ? t : t.startsWith(e.argsText) ? t.slice(e.argsText.length) : t)(e, b.delta);
                      e.argsText += r, r.length > 0 && t.enqueue({
                        type: "tool-call-delta",
                        toolCallType: "function",
                        toolCallId: e.toolCallId,
                        toolName: e.toolName,
                        argsTextDelta: r
                      });
                    }
                  } else if (function (e) {
                    return "response.created" === e.type;
                  }(b)) p = b.response.id, t.enqueue({
                    type: "response-metadata",
                    id: b.response.id,
                    timestamp: new Date(1e3 * b.response.created_at),
                    modelId: b.response.model
                  });else if (function (e) {
                    return "response.output_text.delta" === e.type;
                  }(b)) t.enqueue({
                    type: "text-delta",
                    textDelta: b.delta
                  });else if (function (e) {
                    return "response.reasoning_summary_text.delta" === e.type;
                  }(b)) t.enqueue({
                    type: "reasoning",
                    textDelta: b.delta
                  });else if (function (e) {
                    return "response.output_item.done" === e.type;
                  }(b) && "function_call" === b.item.type) {
                    const e = m[b.output_index];
                    m[b.output_index] = void 0, f = !0, t.enqueue({
                      type: "tool-call",
                      toolCallType: "function",
                      toolCallId: b.item.call_id,
                      toolName: b.item.name,
                      args: null != e ? g(e, b.item.arguments) : b.item.arguments
                    });
                  } else !function (e) {
                    return "response.completed" === e.type || "response.incomplete" === e.type;
                  }(b) ? !function (e) {
                    return "response.output_text.annotation.added" === e.type;
                  }(b) ? function (e) {
                    return "error" === e.type;
                  }(b) && t.enqueue({
                    type: "error",
                    error: b
                  }) : t.enqueue({
                    type: "source",
                    source: {
                      sourceType: "url",
                      id: null != (_ = null == (v = (w = o.config).generateId) ? void 0 : v.call(w)) ? _ : (0, c.$C)(),
                      url: b.annotation.url,
                      title: b.annotation.title
                    }
                  }) : (i = N({
                    finishReason: null == (r = b.response.incomplete_details) ? void 0 : r.reason,
                    hasToolCalls: f
                  }), a = b.response.usage.input_tokens, l = b.response.usage.output_tokens, u = null != (s = null == (n = b.response.usage.input_tokens_details) ? void 0 : n.cached_tokens) ? s : u, d = null != (y = null == (h = b.response.usage.output_tokens_details) ? void 0 : h.reasoning_tokens) ? y : d);
                },
                flush(e) {
                  e.enqueue({
                    type: "finish",
                    finishReason: i,
                    usage: {
                      promptTokens: a,
                      completionTokens: l
                    },
                    ...((null != u || null != d) && {
                      providerMetadata: {
                        openai: {
                          responseId: p,
                          cachedPromptTokens: u,
                          reasoningTokens: d
                        }
                      }
                    })
                  });
                }
              })),
              rawCall: {
                rawPrompt: void 0,
                rawSettings: {}
              },
              rawResponse: {
                headers: n
              },
              request: {},
              warnings: r
            };
          }
        },
        F = u.Ik({
          input_tokens: u.ai(),
          input_tokens_details: u.Ik({
            cached_tokens: u.ai().nullish()
          }).nullish(),
          output_tokens: u.ai(),
          output_tokens_details: u.Ik({
            reasoning_tokens: u.ai().nullish()
          }).nullish()
        }),
        $ = u.Ik({
          type: u.eu("response.output_text.delta"),
          delta: u.Yj()
        }),
        L = u.Ik({
          type: u.k5(["response.completed", "response.incomplete"]),
          response: u.Ik({
            incomplete_details: u.Ik({
              reason: u.Yj()
            }).nullish(),
            usage: F
          })
        }),
        j = u.Ik({
          type: u.eu("response.created"),
          response: u.Ik({
            id: u.Yj(),
            created_at: u.ai(),
            model: u.Yj()
          })
        }),
        G = u.Ik({
          type: u.eu("response.output_item.done"),
          output_index: u.ai(),
          item: u.gM("type", [u.Ik({
            type: u.eu("message")
          }), u.Ik({
            type: u.eu("function_call"),
            id: u.Yj(),
            call_id: u.Yj(),
            name: u.Yj(),
            arguments: u.Yj(),
            status: u.eu("completed")
          })])
        }),
        z = u.Ik({
          type: u.eu("response.function_call_arguments.delta"),
          item_id: u.Yj(),
          output_index: u.ai(),
          delta: u.Yj()
        }),
        H = u.Ik({
          type: u.eu("response.output_item.added"),
          output_index: u.ai(),
          item: u.gM("type", [u.Ik({
            type: u.eu("message")
          }), u.Ik({
            type: u.eu("function_call"),
            id: u.Yj(),
            call_id: u.Yj(),
            name: u.Yj(),
            arguments: u.Yj()
          })])
        }),
        W = u.Ik({
          type: u.eu("response.output_text.annotation.added"),
          annotation: u.Ik({
            type: u.eu("url_citation"),
            url: u.Yj(),
            title: u.Yj()
          })
        }),
        K = u.Ik({
          type: u.eu("response.reasoning_summary_text.delta"),
          item_id: u.Yj(),
          output_index: u.ai(),
          summary_index: u.ai(),
          delta: u.Yj()
        }),
        V = u.Ik({
          type: u.eu("error"),
          code: u.Yj(),
          message: u.Yj(),
          param: u.Yj().nullish(),
          sequence_number: u.ai()
        }),
        Y = u.KC([$, L, j, G, z, H, W, K, V, u.Ik({
          type: u.Yj()
        }).passthrough()]);
      var Z = u.Ik({
          metadata: u.bz().nullish(),
          parallelToolCalls: u.zM().nullish(),
          previousResponseId: u.Yj().nullish(),
          store: u.zM().nullish(),
          user: u.Yj().nullish(),
          reasoningEffort: u.Yj().nullish(),
          strictSchemas: u.zM().nullish(),
          instructions: u.Yj().nullish(),
          reasoningSummary: u.Yj().nullish()
        }),
        Q = u.Ik({});
      var X = {
          webSearchPreview: function ({
            searchContextSize: e,
            userLocation: t
          } = {}) {
            return {
              type: "provider-defined",
              id: "openai.web_search_preview",
              args: {
                searchContextSize: e,
                userLocation: t
              },
              parameters: Q
            };
          }
        },
        ee = u.Ik({
          instructions: u.Yj().nullish(),
          speed: u.ai().min(.25).max(4).default(1).nullish()
        }),
        te = class {
          constructor(e, t) {
            this.modelId = e, this.config = t, this.specificationVersion = "v1";
          }
          get provider() {
            return this.config.provider;
          }
          getArgs({
            text: e,
            voice: t = "alloy",
            outputFormat: r = "mp3",
            speed: n,
            instructions: s,
            providerOptions: o
          }) {
            const i = [],
              a = (0, c.xI)({
                provider: "openai",
                providerOptions: o,
                schema: ee
              }),
              l = {
                model: this.modelId,
                input: e,
                voice: t,
                response_format: "mp3",
                speed: n,
                instructions: s
              };
            if (r && (["mp3", "opus", "aac", "flac", "wav", "pcm"].includes(r) ? l.response_format = r : i.push({
              type: "unsupported-setting",
              setting: "outputFormat",
              details: `Unsupported output format: ${r}. Using mp3 instead.`
            })), a) {
              const e = {};
              for (const t in e) {
                const r = e[t];
                void 0 !== r && (l[t] = r);
              }
            }
            return {
              requestBody: l,
              warnings: i
            };
          }
          async doGenerate(e) {
            var t, r, n;
            const s = null != (n = null == (r = null == (t = this.config._internal) ? void 0 : t.currentDate) ? void 0 : r.call(t)) ? n : new Date(),
              {
                requestBody: o,
                warnings: i
              } = this.getArgs(e),
              {
                value: a,
                responseHeaders: l,
                rawValue: u
              } = await (0, c.GU)({
                url: this.config.url({
                  path: "/audio/speech",
                  modelId: this.modelId
                }),
                headers: (0, c.m2)(this.config.headers(), e.headers),
                body: o,
                failedResponseHandler: h,
                successfulResponseHandler: (0, c.HD)(),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              });
            return {
              audio: a,
              warnings: i,
              request: {
                body: JSON.stringify(o)
              },
              response: {
                timestamp: s,
                modelId: this.modelId,
                headers: l,
                body: u
              }
            };
          }
        };
      function re(e = {}) {
        var t, r, n;
        const s = null != (t = (0, c.ae)(e.baseURL)) ? t : "https://api.openai.com/v1",
          o = null != (r = e.compatibility) ? r : "compatible",
          i = null != (n = e.name) ? n : "openai",
          a = () => ({
            Authorization: `Bearer ${(0, c.WL)({
              apiKey: e.apiKey,
              environmentVariableName: "OPENAI_API_KEY",
              description: "OpenAI"
            })}`,
            "OpenAI-Organization": e.organization,
            "OpenAI-Project": e.project,
            ...e.headers
          }),
          l = (t, r = {}) => new g(t, r, {
            provider: `${i}.chat`,
            url: ({
              path: e
            }) => `${s}${e}`,
            headers: a,
            compatibility: o,
            fetch: e.fetch
          }),
          u = (t, r = {}) => new I(t, r, {
            provider: `${i}.completion`,
            url: ({
              path: e
            }) => `${s}${e}`,
            headers: a,
            compatibility: o,
            fetch: e.fetch
          }),
          d = (t, r = {}) => new C(t, r, {
            provider: `${i}.embedding`,
            url: ({
              path: e
            }) => `${s}${e}`,
            headers: a,
            fetch: e.fetch
          }),
          p = (t, r = {}) => new J(t, r, {
            provider: `${i}.image`,
            url: ({
              path: e
            }) => `${s}${e}`,
            headers: a,
            fetch: e.fetch
          }),
          m = t => new q(t, {
            provider: `${i}.transcription`,
            url: ({
              path: e
            }) => `${s}${e}`,
            headers: a,
            fetch: e.fetch
          }),
          h = t => new te(t, {
            provider: `${i}.speech`,
            url: ({
              path: e
            }) => `${s}${e}`,
            headers: a,
            fetch: e.fetch
          }),
          f = (e, t) => {
            if (new.target) throw new Error("The OpenAI model function cannot be called with the new keyword.");
            return "gpt-3.5-turbo-instruct" === e ? u(e, t) : l(e, t);
          },
          y = function (e, t) {
            return f(e, t);
          };
        return y.languageModel = f, y.chat = l, y.completion = u, y.responses = t => new U(t, {
          provider: `${i}.responses`,
          url: ({
            path: e
          }) => `${s}${e}`,
          headers: a,
          fetch: e.fetch,
          onResponseEvent: e.onResponseEvent
        }), y.embedding = d, y.textEmbedding = d, y.textEmbeddingModel = d, y.image = p, y.imageModel = p, y.transcription = m, y.transcriptionModel = m, y.speech = h, y.speechModel = h, y.tools = X, y;
      }
      re({
        compatibility: "strict"
      });
      var ne = r(95981),
        se = r(95226),
        oe = r(12595),
        ie = r(85897);
      function ae(e, t) {
        return {
          specificationVersion: e.specificationVersion,
          provider: e.provider,
          modelId: e.modelId,
          defaultObjectGenerationMode: e.defaultObjectGenerationMode,
          ...(void 0 === e.supportsImageUrls ? {} : {
            supportsImageUrls: e.supportsImageUrls
          }),
          ...(void 0 === e.supportsStructuredOutputs ? {} : {
            supportsStructuredOutputs: e.supportsStructuredOutputs
          }),
          ...(void 0 === e.supportsUrl ? {} : {
            supportsUrl: e.supportsUrl.bind(e)
          }),
          doGenerate: t => e.doGenerate(t),
          doStream: t.doStream
        };
      }
      var ce = r(55448);
      function le(e, t, r, n = !1, s) {
        if ("string" != typeof e?.body) return e;
        try {
          const o = JSON.parse(e.body);
          if (!(0, ce.u)(o)) return e;
          const i = {
            ...o
          };
          return delete i.temperature, delete i.reasoningEffort, function (e, t, r) {
            const n = function (e) {
              const t = e?.find(e => ["reasoning", "effort", "thought_level"].includes(e.id))?.value;
              return void 0 === t || "" === t || "none" === t ? void 0 : t;
            }(t);
            if (void 0 === n) return;
            if (void 0 === r || !r.includes(n)) return delete e.reasoning, void delete e.reasoning_effort;
            e.reasoning = {
              ...((0, ce.u)(e.reasoning) ? e.reasoning : {}),
              effort: n
            }, delete e.reasoning_effort;
          }(i, t, r), void 0 !== s && void 0 === i.max_output_tokens && (i.max_output_tokens = s), n && function (e) {
            const t = Array.isArray(e.include) ? e.include : [];
            e.include = t.includes("reasoning.encrypted_content") ? t : [...t, "reasoning.encrypted_content"];
          }(i), function (e) {
            const t = e.input;
            if (!Array.isArray(t)) return;
            for (const e of t) (0, ce.u)(e) && "string" == typeof e.call_id && (e.call_id = (0, oe.vc)(e.call_id));
          }(i), {
            ...e,
            body: JSON.stringify(i)
          };
        } catch {
          return e;
        }
      }