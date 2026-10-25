var UNe = class {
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
            seed: c,
            prompt: l,
            providerMetadata: u,
            responseFormat: d
          }) {
            var p, m, h;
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
            null != o && f.push({
              type: "unsupported-setting",
              setting: "topK"
            }), null != c && f.push({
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
              messages: w,
              warnings: v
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
                            image_url: e.image instanceof URL ? e.image.toString() : `data:${null != (r = e.mimeType) ? r : "image/jpeg"};base64,${hs(e.image)}`,
                            detail: null == (s = null == (n = e.providerMetadata) ? void 0 : n.openai) ? void 0 : s.imageDetail
                          };
                        case "file":
                          if (e.data instanceof URL) throw new Nn({
                            functionality: "File URLs in user messages"
                          });
                          if ("application/pdf" === e.mimeType) return {
                            type: "input_file",
                            filename: null != (o = e.filename) ? o : `part-${t}.pdf`,
                            file_data: `data:application/pdf;base64,${e.data}`
                          };
                          throw new Nn({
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
                    output: NNe(e)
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
              prompt: l,
              systemMessageMode: g.systemMessageMode
            });
            f.push(...v);
            const _ = ns({
                provider: "openai",
                providerOptions: u,
                schema: XNe
              }),
              b = null == (p = null == _ ? void 0 : _.strictSchemas) || p,
              S = {
                model: this.modelId,
                input: w,
                temperature: r,
                top_p: s,
                max_output_tokens: t,
                ...("json" === (null == d ? void 0 : d.type) && {
                  text: {
                    format: null != d.schema ? {
                      type: "json_schema",
                      strict: b,
                      name: null != (m = d.name) ? m : "response",
                      description: d.description,
                      schema: d.schema
                    } : {
                      type: "json_object"
                    }
                  }
                }),
                metadata: null == _ ? void 0 : _.metadata,
                parallel_tool_calls: null == _ ? void 0 : _.parallelToolCalls,
                previous_response_id: null == _ ? void 0 : _.previousResponseId,
                store: null == _ ? void 0 : _.store,
                user: null == _ ? void 0 : _.user,
                instructions: null == _ ? void 0 : _.instructions,
                ...(g.isReasoningModel && (null != (null == _ ? void 0 : _.reasoningEffort) || null != (null == _ ? void 0 : _.reasoningSummary)) && {
                  reasoning: {
                    ...(null != (null == _ ? void 0 : _.reasoningEffort) && {
                      effort: _.reasoningEffort
                    }),
                    ...(null != (null == _ ? void 0 : _.reasoningSummary) && {
                      summary: _.reasoningSummary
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
                        throw new Nn({
                          functionality: `Unsupported tool choice type: ${a}`
                        });
                    }
                  }({
                    mode: e,
                    strict: b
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
                        strict: b,
                        name: null != (h = e.name) ? h : "response",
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
                      strict: b
                    }]
                  },
                  warnings: f
                };
              default:
                throw new Error(`Unsupported type: ${y}`);
            }
          }
          async doGenerate(e) {
            var t, r, n, s, o, i, a;
            const {
                args: c,
                warnings: l
              } = this.getArgs(e),
              u = this.config.url({
                path: "/responses",
                modelId: this.modelId
              }),
              {
                responseHeaders: d,
                value: p,
                rawValue: m
              } = await os({
                url: u,
                headers: Ln(this.config.headers(), e.headers),
                body: c,
                failedResponseHandler: fNe,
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
                  usage: LNe
                })),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              });
            if (p.error) throw new Mr({
              message: p.error.message,
              url: u,
              requestBodyValues: c,
              statusCode: 400,
              responseHeaders: d,
              responseBody: m,
              isRetryable: !1
            });
            const h = p.output.filter(e => "message" === e.type).flatMap(e => e.content).filter(e => "output_text" === e.type),
              f = p.output.filter(e => "function_call" === e.type).map(e => ({
                toolCallType: "function",
                toolCallId: e.call_id,
                toolName: e.name,
                args: e.arguments
              })),
              g = null != (r = null == (t = p.output.find(e => "reasoning" === e.type)) ? void 0 : t.summary) ? r : null;
            return {
              text: h.map(e => e.text).join("\n"),
              sources: h.flatMap(e => e.annotations.map(e => {
                var t, r, n;
                return {
                  sourceType: "url",
                  id: null != (n = null == (r = (t = this.config).generateId) ? void 0 : r.call(t)) ? n : zn(),
                  url: e.url,
                  title: e.title
                };
              })),
              finishReason: FNe({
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
                body: m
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
                  cachedPromptTokens: null != (o = null == (s = p.usage.input_tokens_details) ? void 0 : s.cached_tokens) ? o : null,
                  reasoningTokens: null != (a = null == (i = p.usage.output_tokens_details) ? void 0 : i.reasoning_tokens) ? a : null
                }
              },
              warnings: l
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
              } = await os({
                url: this.config.url({
                  path: "/responses",
                  modelId: this.modelId
                }),
                headers: Ln(this.config.headers(), e.headers),
                body: {
                  ...t,
                  stream: !0
                },
                failedResponseHandler: fNe,
                successfulResponseHandler: ls(QNe),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              o = this;
            let i = "unknown",
              a = NaN,
              c = NaN,
              l = null,
              u = null,
              d = null;
            const p = {};
            let m = !1;
            const h = (e, t) => {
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
                  var r, n, s, f, g, y, w, v;
                  if (!e.success) return i = "error", void t.enqueue({
                    type: "error",
                    error: e.error
                  });
                  null != o.config.onResponseEvent && o.config.onResponseEvent(e.rawValue);
                  const _ = e.value;
                  if (function (e) {
                    return "response.output_item.added" === e.type;
                  }(_)) "function_call" === _.item.type && (p[_.output_index] = {
                    toolName: _.item.name,
                    toolCallId: _.item.call_id,
                    argsText: _.item.arguments
                  }, _.item.arguments.length > 0 && t.enqueue({
                    type: "tool-call-delta",
                    toolCallType: "function",
                    toolCallId: _.item.call_id,
                    toolName: _.item.name,
                    argsTextDelta: _.item.arguments
                  }));else if (function (e) {
                    return "response.function_call_arguments.delta" === e.type;
                  }(_)) {
                    const e = p[_.output_index];
                    if (null != e) {
                      const r = ((e, t) => 0 === t.length ? "" : 0 === e.argsText.length ? t : t.startsWith(e.argsText) ? t.slice(e.argsText.length) : t)(e, _.delta);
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
                  }(_)) d = _.response.id, t.enqueue({
                    type: "response-metadata",
                    id: _.response.id,
                    timestamp: new Date(1e3 * _.response.created_at),
                    modelId: _.response.model
                  });else if (function (e) {
                    return "response.output_text.delta" === e.type;
                  }(_)) t.enqueue({
                    type: "text-delta",
                    textDelta: _.delta
                  });else if (function (e) {
                    return "response.reasoning_summary_text.delta" === e.type;
                  }(_)) t.enqueue({
                    type: "reasoning",
                    textDelta: _.delta
                  });else if (function (e) {
                    return "response.output_item.done" === e.type;
                  }(_) && "function_call" === _.item.type) {
                    const e = p[_.output_index];
                    p[_.output_index] = void 0, m = !0, t.enqueue({
                      type: "tool-call",
                      toolCallType: "function",
                      toolCallId: _.item.call_id,
                      toolName: _.item.name,
                      args: null != e ? h(e, _.item.arguments) : _.item.arguments
                    });
                  } else !function (e) {
                    return "response.completed" === e.type || "response.incomplete" === e.type;
                  }(_) ? !function (e) {
                    return "response.output_text.annotation.added" === e.type;
                  }(_) ? function (e) {
                    return "error" === e.type;
                  }(_) && t.enqueue({
                    type: "error",
                    error: _
                  }) : t.enqueue({
                    type: "source",
                    source: {
                      sourceType: "url",
                      id: null != (v = null == (w = (y = o.config).generateId) ? void 0 : w.call(y)) ? v : zn(),
                      url: _.annotation.url,
                      title: _.annotation.title
                    }
                  }) : (i = FNe({
                    finishReason: null == (r = _.response.incomplete_details) ? void 0 : r.reason,
                    hasToolCalls: m
                  }), a = _.response.usage.input_tokens, c = _.response.usage.output_tokens, l = null != (s = null == (n = _.response.usage.input_tokens_details) ? void 0 : n.cached_tokens) ? s : l, u = null != (g = null == (f = _.response.usage.output_tokens_details) ? void 0 : f.reasoning_tokens) ? g : u);
                },
                flush(e) {
                  e.enqueue({
                    type: "finish",
                    finishReason: i,
                    usage: {
                      promptTokens: a,
                      completionTokens: c
                    },
                    ...((null != l || null != u) && {
                      providerMetadata: {
                        openai: {
                          responseId: d,
                          cachedPromptTokens: l,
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
        LNe = ys.Ik({
          input_tokens: ys.ai(),
          input_tokens_details: ys.Ik({
            cached_tokens: ys.ai().nullish()
          }).nullish(),
          output_tokens: ys.ai(),
          output_tokens_details: ys.Ik({
            reasoning_tokens: ys.ai().nullish()
          }).nullish()
        }),
        $Ne = ys.Ik({
          type: ys.eu("response.output_text.delta"),
          delta: ys.Yj()
        }),
        jNe = ys.Ik({
          type: ys.k5(["response.completed", "response.incomplete"]),
          response: ys.Ik({
            incomplete_details: ys.Ik({
              reason: ys.Yj()
            }).nullish(),
            usage: LNe
          })
        }),
        GNe = ys.Ik({
          type: ys.eu("response.created"),
          response: ys.Ik({
            id: ys.Yj(),
            created_at: ys.ai(),
            model: ys.Yj()
          })
        }),
        zNe = ys.Ik({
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
        WNe = ys.Ik({
          type: ys.eu("response.function_call_arguments.delta"),
          item_id: ys.Yj(),
          output_index: ys.ai(),
          delta: ys.Yj()
        }),
        HNe = ys.Ik({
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
        KNe = ys.Ik({
          type: ys.eu("response.output_text.annotation.added"),
          annotation: ys.Ik({
            type: ys.eu("url_citation"),
            url: ys.Yj(),
            title: ys.Yj()
          })
        }),
        VNe = ys.Ik({
          type: ys.eu("response.reasoning_summary_text.delta"),
          item_id: ys.Yj(),
          output_index: ys.ai(),
          summary_index: ys.ai(),
          delta: ys.Yj()
        }),
        YNe = ys.Ik({
          type: ys.eu("error"),
          code: ys.Yj(),
          message: ys.Yj(),
          param: ys.Yj().nullish(),
          sequence_number: ys.ai()
        }),
        QNe = ys.KC([$Ne, jNe, GNe, zNe, WNe, HNe, KNe, VNe, YNe, ys.Ik({
          type: ys.Yj()
        }).passthrough()]);
      var XNe = ys.Ik({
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
        ZNe = ys.Ik({});
      var eFe = {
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
              parameters: ZNe
            };
          }
        },
        tFe = ys.Ik({
          instructions: ys.Yj().nullish(),
          speed: ys.ai().min(.25).max(4).default(1).nullish()
        }),
        rFe = class {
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
              a = ns({
                provider: "openai",
                providerOptions: o,
                schema: tFe
              }),
              c = {
                model: this.modelId,
                input: e,
                voice: t,
                response_format: "mp3",
                speed: n,
                instructions: s
              };
            if (r && (["mp3", "opus", "aac", "flac", "wav", "pcm"].includes(r) ? c.response_format = r : i.push({
              type: "unsupported-setting",
              setting: "outputFormat",
              details: `Unsupported output format: ${r}. Using mp3 instead.`
            })), a) {
              const e = {};
              for (const t in e) {
                const r = e[t];
                void 0 !== r && (c[t] = r);
              }
            }
            return {
              requestBody: c,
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
                responseHeaders: c,
                rawValue: l
              } = await os({
                url: this.config.url({
                  path: "/audio/speech",
                  modelId: this.modelId
                }),
                headers: Ln(this.config.headers(), e.headers),
                body: o,
                failedResponseHandler: fNe,
                successfulResponseHandler: async ({
                  response: e,
                  url: t,
                  requestBodyValues: r
                }) => {
                  const n = jn(e);
                  if (!e.body) throw new Mr({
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
                  } catch (s) {
                    throw new Mr({
                      message: "Failed to read response as array buffer",
                      url: t,
                      requestBodyValues: r,
                      statusCode: e.status,
                      responseHeaders: n,
                      responseBody: void 0,
                      cause: s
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
                body: JSON.stringify(o)
              },
              response: {
                timestamp: s,
                modelId: this.modelId,
                headers: c,
                body: l
              }
            };
          }
        };
      function nFe(e = {}) {
        var t, r, n;
        const s = null != (t = fs(e.baseURL)) ? t : "https://api.openai.com/v1",
          o = null != (r = e.compatibility) ? r : "compatible",
          i = null != (n = e.name) ? n : "openai",
          a = () => ({
            Authorization: `Bearer ${Kn({
              apiKey: e.apiKey,
              environmentVariableName: "OPENAI_API_KEY",
              description: "OpenAI"
            })}`,
            "OpenAI-Organization": e.organization,
            "OpenAI-Project": e.project,
            ...e.headers
          }),
          c = (t, r = {}) => new yNe(t, r, {
            provider: `${i}.chat`,
            url: ({
              path: e
            }) => `${s}${e}`,
            headers: a,
            compatibility: o,
            fetch: e.fetch
          }),
          l = (t, r = {}) => new ENe(t, r, {
            provider: `${i}.completion`,
            url: ({
              path: e
            }) => `${s}${e}`,
            headers: a,
            compatibility: o,
            fetch: e.fetch
          }),
          u = (t, r = {}) => new CNe(t, r, {
            provider: `${i}.embedding`,
            url: ({
              path: e
            }) => `${s}${e}`,
            headers: a,
            fetch: e.fetch
          }),
          d = (t, r = {}) => new MNe(t, r, {
            provider: `${i}.image`,
            url: ({
              path: e
            }) => `${s}${e}`,
            headers: a,
            fetch: e.fetch
          }),
          p = t => new DNe(t, {
            provider: `${i}.transcription`,
            url: ({
              path: e
            }) => `${s}${e}`,
            headers: a,
            fetch: e.fetch
          }),
          m = t => new rFe(t, {
            provider: `${i}.speech`,
            url: ({
              path: e
            }) => `${s}${e}`,
            headers: a,
            fetch: e.fetch
          }),
          h = (e, t) => {
            if (new.target) throw new Error("The OpenAI model function cannot be called with the new keyword.");
            return "gpt-3.5-turbo-instruct" === e ? l(e, t) : c(e, t);
          },
          f = function (e, t) {
            return h(e, t);
          };
        return f.languageModel = h, f.chat = c, f.completion = l, f.responses = t => new UNe(t, {
          provider: `${i}.responses`,
          url: ({
            path: e
          }) => `${s}${e}`,
          headers: a,
          fetch: e.fetch,
          onResponseEvent: e.onResponseEvent
        }), f.embedding = u, f.textEmbedding = u, f.textEmbeddingModel = u, f.image = d, f.imageModel = d, f.transcription = p, f.transcriptionModel = p, f.speech = m, f.speechModel = m, f.tools = eFe, f;
      }
      nFe({
        compatibility: "strict"
      });
      function sFe(e, t) {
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
      const oFe = "New Agent";