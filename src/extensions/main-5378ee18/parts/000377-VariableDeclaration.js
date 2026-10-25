var A5e = class {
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
            topP: o,
            topK: s,
            presencePenalty: i,
            frequencyPenalty: a,
            seed: l,
            prompt: c,
            providerMetadata: u,
            responseFormat: d
          }) {
            var p, h, m;
            const f = [],
              g = function (e) {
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
              y = e.type;
            null != s && f.push({
              type: "unsupported-setting",
              setting: "topK"
            }), null != l && f.push({
              type: "unsupported-setting",
              setting: "seed"
            }), null != i && f.push({
              type: "unsupported-setting",
              setting: "presencePenalty"
            }), null != a && f.push({
              type: "unsupported-setting",
              setting: "frequencyPenalty"
            }), null != n && f.push({
              type: "unsupported-setting",
              setting: "stopSequences"
            });
            const {
              messages: v,
              warnings: w
            } = function ({
              prompt: e,
              systemMessageMode: t
            }) {
              const r = [],
                n = [];
              for (const {
                role: o,
                content: s
              } of e) switch (o) {
                case "system":
                  switch (t) {
                    case "system":
                      r.push({
                        role: "system",
                        content: s
                      });
                      break;
                    case "developer":
                      r.push({
                        role: "developer",
                        content: s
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
                    content: s.map((e, t) => {
                      var r, n, o, s;
                      switch (e.type) {
                        case "text":
                          return {
                            type: "input_text",
                            text: e.text
                          };
                        case "image":
                          return {
                            type: "input_image",
                            image_url: e.image instanceof URL ? e.image.toString() : `data:${null != (r = e.mimeType) ? r : "image/jpeg"};base64,${ms(e.image)}`,
                            detail: null == (o = null == (n = e.providerMetadata) ? void 0 : n.openai) ? void 0 : o.imageDetail
                          };
                        case "file":
                          if (e.data instanceof URL) throw new Uo({
                            functionality: "File URLs in user messages"
                          });
                          if ("application/pdf" === e.mimeType) return {
                            type: "input_file",
                            filename: null != (s = e.filename) ? s : `part-${t}.pdf`,
                            file_data: `data:application/pdf;base64,${e.data}`
                          };
                          throw new Uo({
                            functionality: "Only PDF files are supported in user messages"
                          });
                      }
                    })
                  });
                  break;
                case "assistant":
                  for (const e of s) switch (e.type) {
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
                  for (const e of s) r.push({
                    type: "function_call_output",
                    call_id: e.toolCallId,
                    output: C5e(e)
                  });
                  break;
                default:
                  throw new Error(`Unsupported role: ${o}`);
              }
              return {
                messages: r,
                warnings: n
              };
            }({
              prompt: c,
              systemMessageMode: g.systemMessageMode
            });
            f.push(...w);
            const b = ns({
                provider: "openai",
                providerOptions: u,
                schema: q5e
              }),
              _ = null == (p = null == b ? void 0 : b.strictSchemas) || p,
              S = {
                model: this.modelId,
                input: v,
                temperature: r,
                top_p: o,
                max_output_tokens: t,
                ...("json" === (null == d ? void 0 : d.type) && {
                  text: {
                    format: null != d.schema ? {
                      type: "json_schema",
                      strict: _,
                      name: null != (h = d.name) ? h : "response",
                      description: d.description,
                      schema: d.schema
                    } : {
                      type: "json_object"
                    }
                  }
                }),
                metadata: null == b ? void 0 : b.metadata,
                parallel_tool_calls: null == b ? void 0 : b.parallelToolCalls,
                previous_response_id: null == b ? void 0 : b.previousResponseId,
                store: null == b ? void 0 : b.store,
                user: null == b ? void 0 : b.user,
                instructions: null == b ? void 0 : b.instructions,
                ...(g.isReasoningModel && (null != (null == b ? void 0 : b.reasoningEffort) || null != (null == b ? void 0 : b.reasoningSummary)) && {
                  reasoning: {
                    ...(null != (null == b ? void 0 : b.reasoningEffort) && {
                      effort: b.reasoningEffort
                    }),
                    ...(null != (null == b ? void 0 : b.reasoningSummary) && {
                      summary: b.reasoningSummary
                    })
                  }
                }),
                ...(g.requiredAutoTruncation && {
                  truncation: "auto"
                })
              };
            switch (g.isReasoningModel && (null != S.temperature && (S.temperature = void 0, f.push({
              type: "unsupported-setting",
              setting: "temperature",
              details: "temperature is not supported for reasoning models"
            })), null != S.top_p && (S.top_p = void 0, f.push({
              type: "unsupported-setting",
              setting: "topP",
              details: "topP is not supported for reasoning models"
            }))), y) {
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
                      o = [];
                    if (null == n) return {
                      tools: void 0,
                      tool_choice: void 0,
                      toolWarnings: o
                    };
                    const s = e.toolChoice,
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
                        }) : o.push({
                          type: "unsupported-tool",
                          tool: e
                        });
                        break;
                      default:
                        o.push({
                          type: "unsupported-tool",
                          tool: e
                        });
                    }
                    if (null == s) return {
                      tools: i,
                      tool_choice: void 0,
                      toolWarnings: o
                    };
                    const a = s.type;
                    switch (a) {
                      case "auto":
                      case "none":
                      case "required":
                        return {
                          tools: i,
                          tool_choice: a,
                          toolWarnings: o
                        };
                      case "tool":
                        return "web_search_preview" === s.toolName ? {
                          tools: i,
                          tool_choice: {
                            type: "web_search_preview"
                          },
                          toolWarnings: o
                        } : {
                          tools: i,
                          tool_choice: {
                            type: "function",
                            name: s.toolName
                          },
                          toolWarnings: o
                        };
                      default:
                        throw new Uo({
                          functionality: `Unsupported tool choice type: ${a}`
                        });
                    }
                  }({
                    mode: e,
                    strict: _
                  });
                  return {
                    args: {
                      ...S,
                      tools: t,
                      tool_choice: r
                    },
                    warnings: [...f, ...n]
                  };
                }
              case "object-json":
                return {
                  args: {
                    ...S,
                    text: {
                      format: null != e.schema ? {
                        type: "json_schema",
                        strict: _,
                        name: null != (m = e.name) ? m : "response",
                        description: e.description,
                        schema: e.schema
                      } : {
                        type: "json_object"
                      }
                    }
                  },
                  warnings: f
                };
              case "object-tool":
                return {
                  args: {
                    ...S,
                    tool_choice: {
                      type: "function",
                      name: e.tool.name
                    },
                    tools: [{
                      type: "function",
                      name: e.tool.name,
                      description: e.tool.description,
                      parameters: e.tool.parameters,
                      strict: _
                    }]
                  },
                  warnings: f
                };
              default:
                throw new Error(`Unsupported type: ${y}`);
            }
          }
          async doGenerate(e) {
            var t, r, n, o, s, i, a;
            const {
                args: l,
                warnings: c
              } = this.getArgs(e),
              u = this.config.url({
                path: "/responses",
                modelId: this.modelId
              }),
              {
                responseHeaders: d,
                value: p,
                rawValue: h
              } = await ss({
                url: u,
                headers: qo(this.config.headers(), e.headers),
                body: l,
                failedResponseHandler: o5e,
                successfulResponseHandler: us(ys.Ik({
                  id: ys.Yj(),
                  created_at: ys.ai(),
                  error: ys.Ik({
                    message: ys.Yj(),
                    code: ys.Yj()
                  }).nullish(),
                  model: ys.Yj(),
                  output: ys.YO(ys.gM("type", [ys.Ik({
                    type: ys.eu("message"),
                    role: ys.eu("assistant"),
                    content: ys.YO(ys.Ik({
                      type: ys.eu("output_text"),
                      text: ys.Yj(),
                      annotations: ys.YO(ys.Ik({
                        type: ys.eu("url_citation"),
                        start_index: ys.ai(),
                        end_index: ys.ai(),
                        url: ys.Yj(),
                        title: ys.Yj()
                      }))
                    }))
                  }), ys.Ik({
                    type: ys.eu("function_call"),
                    call_id: ys.Yj(),
                    name: ys.Yj(),
                    arguments: ys.Yj()
                  }), ys.Ik({
                    type: ys.eu("web_search_call")
                  }), ys.Ik({
                    type: ys.eu("computer_call")
                  }), ys.Ik({
                    type: ys.eu("reasoning"),
                    summary: ys.YO(ys.Ik({
                      type: ys.eu("summary_text"),
                      text: ys.Yj()
                    }))
                  })])),
                  incomplete_details: ys.Ik({
                    reason: ys.Yj()
                  }).nullable(),
                  usage: P5e
                })),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              });
            if (p.error) throw new Rn({
              message: p.error.message,
              url: u,
              requestBodyValues: l,
              statusCode: 400,
              responseHeaders: d,
              responseBody: h,
              isRetryable: !1
            });
            const m = p.output.filter(e => "message" === e.type).flatMap(e => e.content).filter(e => "output_text" === e.type),
              f = p.output.filter(e => "function_call" === e.type).map(e => ({
                toolCallType: "function",
                toolCallId: e.call_id,
                toolName: e.name,
                args: e.arguments
              })),
              g = null != (r = null == (t = p.output.find(e => "reasoning" === e.type)) ? void 0 : t.summary) ? r : null;
            return {
              text: m.map(e => e.text).join("\n"),
              sources: m.flatMap(e => e.annotations.map(e => {
                var t, r, n;
                return {
                  sourceType: "url",
                  id: null != (n = null == (r = (t = this.config).generateId) ? void 0 : r.call(t)) ? n : Ho(),
                  url: e.url,
                  title: e.title
                };
              })),
              finishReason: I5e({
                finishReason: null == (n = p.incomplete_details) ? void 0 : n.reason,
                hasToolCalls: f.length > 0
              }),
              toolCalls: f.length > 0 ? f : void 0,
              reasoning: g ? g.map(e => ({
                type: "text",
                text: e.text
              })) : void 0,
              usage: {
                promptTokens: p.usage.input_tokens,
                completionTokens: p.usage.output_tokens
              },
              rawCall: {
                rawPrompt: void 0,
                rawSettings: {}
              },
              rawResponse: {
                headers: d,
                body: h
              },
              request: {},
              response: {
                id: p.id,
                timestamp: new Date(1e3 * p.created_at),
                modelId: p.model
              },
              providerMetadata: {
                openai: {
                  responseId: p.id,
                  cachedPromptTokens: null != (s = null == (o = p.usage.input_tokens_details) ? void 0 : o.cached_tokens) ? s : null,
                  reasoningTokens: null != (a = null == (i = p.usage.output_tokens_details) ? void 0 : i.reasoning_tokens) ? a : null
                }
              },
              warnings: c
            };
          }
          async doStream(e) {
            const {
                args: t,
                warnings: r
              } = this.getArgs(e),
              {
                responseHeaders: n,
                value: o
              } = await ss({
                url: this.config.url({
                  path: "/responses",
                  modelId: this.modelId
                }),
                headers: qo(this.config.headers(), e.headers),
                body: {
                  ...t,
                  stream: !0
                },
                failedResponseHandler: o5e,
                successfulResponseHandler: cs($5e),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              s = this;
            let i = "unknown",
              a = NaN,
              l = NaN,
              c = null,
              u = null,
              d = null;
            const p = {};
            let h = !1;
            const m = (e, t) => {
              if (0 === e.argsText.length || t === e.argsText) return t;
              if (t.startsWith(e.argsText)) {
                const r = t.slice(e.argsText.length);
                if (0 === r.length || e.argsText.endsWith(r)) return e.argsText;
              }
              return t;
            };
            return {
              stream: o.pipeThrough(new TransformStream({
                transform(e, t) {
                  var r, n, o, f, g, y, v, w;
                  if (!e.success) return i = "error", void t.enqueue({
                    type: "error",
                    error: e.error
                  });
                  null != s.config.onResponseEvent && s.config.onResponseEvent(e.rawValue);
                  const b = e.value;
                  if (function (e) {
                    return "response.output_item.added" === e.type;
                  }(b)) "function_call" === b.item.type && (p[b.output_index] = {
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
                    const e = p[b.output_index];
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
                  }(b)) d = b.response.id, t.enqueue({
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
                    const e = p[b.output_index];
                    p[b.output_index] = void 0, h = !0, t.enqueue({
                      type: "tool-call",
                      toolCallType: "function",
                      toolCallId: b.item.call_id,
                      toolName: b.item.name,
                      args: null != e ? m(e, b.item.arguments) : b.item.arguments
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
                      id: null != (w = null == (v = (y = s.config).generateId) ? void 0 : v.call(y)) ? w : Ho(),
                      url: b.annotation.url,
                      title: b.annotation.title
                    }
                  }) : (i = I5e({
                    finishReason: null == (r = b.response.incomplete_details) ? void 0 : r.reason,
                    hasToolCalls: h
                  }), a = b.response.usage.input_tokens, l = b.response.usage.output_tokens, c = null != (o = null == (n = b.response.usage.input_tokens_details) ? void 0 : n.cached_tokens) ? o : c, u = null != (g = null == (f = b.response.usage.output_tokens_details) ? void 0 : f.reasoning_tokens) ? g : u);
                },
                flush(e) {
                  e.enqueue({
                    type: "finish",
                    finishReason: i,
                    usage: {
                      promptTokens: a,
                      completionTokens: l
                    },
                    ...((null != c || null != u) && {
                      providerMetadata: {
                        openai: {
                          responseId: d,
                          cachedPromptTokens: c,
                          reasoningTokens: u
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
        P5e = ys.Ik({
          input_tokens: ys.ai(),
          input_tokens_details: ys.Ik({
            cached_tokens: ys.ai().nullish()
          }).nullish(),
          output_tokens: ys.ai(),
          output_tokens_details: ys.Ik({
            reasoning_tokens: ys.ai().nullish()
          }).nullish()
        }),
        M5e = ys.Ik({
          type: ys.eu("response.output_text.delta"),
          delta: ys.Yj()
        }),
        R5e = ys.Ik({
          type: ys.k5(["response.completed", "response.incomplete"]),
          response: ys.Ik({
            incomplete_details: ys.Ik({
              reason: ys.Yj()
            }).nullish(),
            usage: P5e
          })
        }),
        O5e = ys.Ik({
          type: ys.eu("response.created"),
          response: ys.Ik({
            id: ys.Yj(),
            created_at: ys.ai(),
            model: ys.Yj()
          })
        }),
        D5e = ys.Ik({
          type: ys.eu("response.output_item.done"),
          output_index: ys.ai(),
          item: ys.gM("type", [ys.Ik({
            type: ys.eu("message")
          }), ys.Ik({
            type: ys.eu("function_call"),
            id: ys.Yj(),
            call_id: ys.Yj(),
            name: ys.Yj(),
            arguments: ys.Yj(),
            status: ys.eu("completed")
          })])
        }),
        N5e = ys.Ik({
          type: ys.eu("response.function_call_arguments.delta"),
          item_id: ys.Yj(),
          output_index: ys.ai(),
          delta: ys.Yj()
        }),
        F5e = ys.Ik({
          type: ys.eu("response.output_item.added"),
          output_index: ys.ai(),
          item: ys.gM("type", [ys.Ik({
            type: ys.eu("message")
          }), ys.Ik({
            type: ys.eu("function_call"),
            id: ys.Yj(),
            call_id: ys.Yj(),
            name: ys.Yj(),
            arguments: ys.Yj()
          })])
        }),
        L5e = ys.Ik({
          type: ys.eu("response.output_text.annotation.added"),
          annotation: ys.Ik({
            type: ys.eu("url_citation"),
            url: ys.Yj(),
            title: ys.Yj()
          })
        }),
        U5e = ys.Ik({
          type: ys.eu("response.reasoning_summary_text.delta"),
          item_id: ys.Yj(),
          output_index: ys.ai(),
          summary_index: ys.ai(),
          delta: ys.Yj()
        }),
        B5e = ys.Ik({
          type: ys.eu("error"),
          code: ys.Yj(),
          message: ys.Yj(),
          param: ys.Yj().nullish(),
          sequence_number: ys.ai()
        }),
        $5e = ys.KC([M5e, R5e, O5e, D5e, N5e, F5e, L5e, U5e, B5e, ys.Ik({
          type: ys.Yj()
        }).passthrough()]);
      var q5e = ys.Ik({
          metadata: ys.bz().nullish(),
          parallelToolCalls: ys.zM().nullish(),
          previousResponseId: ys.Yj().nullish(),
          store: ys.zM().nullish(),
          user: ys.Yj().nullish(),
          reasoningEffort: ys.Yj().nullish(),
          strictSchemas: ys.zM().nullish(),
          instructions: ys.Yj().nullish(),
          reasoningSummary: ys.Yj().nullish()
        }),
        j5e = ys.Ik({});
      var J5e = {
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
              parameters: j5e
            };
          }
        },
        z5e = ys.Ik({
          instructions: ys.Yj().nullish(),
          speed: ys.ai().min(.25).max(4).default(1).nullish()
        }),
        H5e = class {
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
            instructions: o,
            providerOptions: s
          }) {
            const i = [],
              a = ns({
                provider: "openai",
                providerOptions: s,
                schema: z5e
              }),
              l = {
                model: this.modelId,
                input: e,
                voice: t,
                response_format: "mp3",
                speed: n,
                instructions: o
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
            const o = null != (n = null == (r = null == (t = this.config._internal) ? void 0 : t.currentDate) ? void 0 : r.call(t)) ? n : new Date(),
              {
                requestBody: s,
                warnings: i
              } = this.getArgs(e),
              {
                value: a,
                responseHeaders: l,
                rawValue: c
              } = await ss({
                url: this.config.url({
                  path: "/audio/speech",
                  modelId: this.modelId
                }),
                headers: qo(this.config.headers(), e.headers),
                body: s,
                failedResponseHandler: o5e,
                successfulResponseHandler: async ({
                  response: e,
                  url: t,
                  requestBodyValues: r
                }) => {
                  const n = Jo(e);
                  if (!e.body) throw new Rn({
                    message: "Response body is empty",
                    url: t,
                    requestBodyValues: r,
                    statusCode: e.status,
                    responseHeaders: n,
                    responseBody: void 0
                  });
                  try {
                    const t = await e.arrayBuffer();
                    return {
                      responseHeaders: n,
                      value: new Uint8Array(t)
                    };
                  } catch (o) {
                    throw new Rn({
                      message: "Failed to read response as array buffer",
                      url: t,
                      requestBodyValues: r,
                      statusCode: e.status,
                      responseHeaders: n,
                      responseBody: void 0,
                      cause: o
                    });
                  }
                },
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              });
            return {
              audio: a,
              warnings: i,
              request: {
                body: JSON.stringify(s)
              },
              response: {
                timestamp: o,
                modelId: this.modelId,
                headers: l,
                body: c
              }
            };
          }
        };
      function W5e(e = {}) {
        var t, r, n;
        const o = null != (t = fs(e.baseURL)) ? t : "https://api.openai.com/v1",
          s = null != (r = e.compatibility) ? r : "compatible",
          i = null != (n = e.name) ? n : "openai",
          a = () => ({
            Authorization: `Bearer ${Yo({
              apiKey: e.apiKey,
              environmentVariableName: "OPENAI_API_KEY",
              description: "OpenAI"
            })}`,
            "OpenAI-Organization": e.organization,
            "OpenAI-Project": e.project,
            ...e.headers
          }),
          l = (t, r = {}) => new i5e(t, r, {
            provider: `${i}.chat`,
            url: ({
              path: e
            }) => `${o}${e}`,
            headers: a,
            compatibility: s,
            fetch: e.fetch
          }),
          c = (t, r = {}) => new m5e(t, r, {
            provider: `${i}.completion`,
            url: ({
              path: e
            }) => `${o}${e}`,
            headers: a,
            compatibility: s,
            fetch: e.fetch
          }),
          u = (t, r = {}) => new y5e(t, r, {
            provider: `${i}.embedding`,
            url: ({
              path: e
            }) => `${o}${e}`,
            headers: a,
            fetch: e.fetch
          }),
          d = (t, r = {}) => new _5e(t, r, {
            provider: `${i}.image`,
            url: ({
              path: e
            }) => `${o}${e}`,
            headers: a,
            fetch: e.fetch
          }),
          p = t => new T5e(t, {
            provider: `${i}.transcription`,
            url: ({
              path: e
            }) => `${o}${e}`,
            headers: a,
            fetch: e.fetch
          }),
          h = t => new H5e(t, {
            provider: `${i}.speech`,
            url: ({
              path: e
            }) => `${o}${e}`,
            headers: a,
            fetch: e.fetch
          }),
          m = (e, t) => {
            if (new.target) throw new Error("The OpenAI model function cannot be called with the new keyword.");
            return "gpt-3.5-turbo-instruct" === e ? c(e, t) : l(e, t);
          },
          f = function (e, t) {
            return m(e, t);
          };
        return f.languageModel = m, f.chat = l, f.completion = c, f.responses = t => new A5e(t, {
          provider: `${i}.responses`,
          url: ({
            path: e
          }) => `${o}${e}`,
          headers: a,
          fetch: e.fetch,
          onResponseEvent: e.onResponseEvent
        }), f.embedding = u, f.textEmbedding = u, f.textEmbeddingModel = u, f.image = d, f.imageModel = d, f.transcription = p, f.transcriptionModel = p, f.speech = h, f.speechModel = h, f.tools = J5e, f;
      }
      W5e({
        compatibility: "strict"
      });
      function G5e(e, t) {
        return void 0 !== t?.endpoint ? t.endpoint : function (e, t) {
          const r = function (e) {
            return e.trim().toLowerCase();
          }(e);
          if (function (e) {
            if (void 0 === e) return !1;
            try {
              return "api.openai.com" === new URL(e).hostname.toLowerCase();
            } catch {
              return !1;
            }
          }(t) && r.startsWith("gpt-5")) return "responses";
          return r.includes("codex") ? "responses" : "chat_completions";
        }(e, t?.baseUrl);
      }
      const Y5e = "New Agent";