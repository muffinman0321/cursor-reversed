var i5e = class {
          constructor(e, t, r) {
            this.specificationVersion = "v1", this.modelId = e, this.settings = t, this.config = r;
          }
          get supportsStructuredOutputs() {
            var e;
            return null != (e = this.settings.structuredOutputs) ? e : u5e(this.modelId);
          }
          get defaultObjectGenerationMode() {
            return this.modelId.startsWith("gpt-4o-audio-preview") ? "tool" : this.supportsStructuredOutputs ? "json" : "tool";
          }
          get provider() {
            return this.config.provider;
          }
          get supportsImageUrls() {
            return !this.settings.downloadImages;
          }
          getArgs({
            mode: e,
            prompt: t,
            maxTokens: r,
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
            var p, h, m, f, g, y, v, w;
            const b = e.type,
              _ = [];
            null != s && _.push({
              type: "unsupported-setting",
              setting: "topK"
            }), "json" !== (null == c ? void 0 : c.type) || null == c.schema || this.supportsStructuredOutputs || _.push({
              type: "unsupported-setting",
              setting: "responseFormat",
              details: "JSON response format schema is only supported with structuredOutputs"
            });
            const S = this.settings.useLegacyFunctionCalling;
            if (S && !0 === this.settings.parallelToolCalls) throw new Uo({
              functionality: "useLegacyFunctionCalling with parallelToolCalls"
            });
            if (S && this.supportsStructuredOutputs) throw new Uo({
              functionality: "structuredOutputs with useLegacyFunctionCalling"
            });
            const {
              messages: x,
              warnings: k
            } = function ({
              prompt: e,
              useLegacyFunctionCalling: t = !1,
              systemMessageMode: r = "system"
            }) {
              const n = [],
                o = [];
              for (const {
                role: s,
                content: i
              } of e) switch (s) {
                case "system":
                  switch (r) {
                    case "system":
                      n.push({
                        role: "system",
                        content: i
                      });
                      break;
                    case "developer":
                      n.push({
                        role: "developer",
                        content: i
                      });
                      break;
                    case "remove":
                      o.push({
                        type: "other",
                        message: "system messages are removed for this model"
                      });
                      break;
                    default:
                      throw new Error(`Unsupported system message mode: ${r}`);
                  }
                  break;
                case "user":
                  if (1 === i.length && "text" === i[0].type) {
                    n.push({
                      role: "user",
                      content: i[0].text
                    });
                    break;
                  }
                  n.push({
                    role: "user",
                    content: i.map((e, t) => {
                      var r, n, o, s;
                      switch (e.type) {
                        case "text":
                          return {
                            type: "text",
                            text: e.text
                          };
                        case "image":
                          return {
                            type: "image_url",
                            image_url: {
                              url: e.image instanceof URL ? e.image.toString() : `data:${null != (r = e.mimeType) ? r : "image/jpeg"};base64,${ms(e.image)}`,
                              detail: null == (o = null == (n = e.providerMetadata) ? void 0 : n.openai) ? void 0 : o.imageDetail
                            }
                          };
                        case "file":
                          if (e.data instanceof URL) throw new Uo({
                            functionality: "'File content parts with URL data' functionality not supported."
                          });
                          switch (e.mimeType) {
                            case "audio/wav":
                              return {
                                type: "input_audio",
                                input_audio: {
                                  data: e.data,
                                  format: "wav"
                                }
                              };
                            case "audio/mp3":
                            case "audio/mpeg":
                              return {
                                type: "input_audio",
                                input_audio: {
                                  data: e.data,
                                  format: "mp3"
                                }
                              };
                            case "application/pdf":
                              return {
                                type: "file",
                                file: {
                                  filename: null != (s = e.filename) ? s : `part-${t}.pdf`,
                                  file_data: `data:application/pdf;base64,${e.data}`
                                }
                              };
                            default:
                              throw new Uo({
                                functionality: `File content part type ${e.mimeType} in user messages`
                              });
                          }
                      }
                    })
                  });
                  break;
                case "assistant":
                  {
                    let e = "";
                    const r = [];
                    for (const t of i) switch (t.type) {
                      case "text":
                        e += t.text;
                        break;
                      case "tool-call":
                        r.push({
                          id: t.toolCallId,
                          type: "function",
                          function: {
                            name: t.toolName,
                            arguments: JSON.stringify(t.args)
                          }
                        });
                    }
                    if (t) {
                      if (r.length > 1) throw new Uo({
                        functionality: "useLegacyFunctionCalling with multiple tool calls in one message"
                      });
                      n.push({
                        role: "assistant",
                        content: e,
                        function_call: r.length > 0 ? r[0].function : void 0
                      });
                    } else n.push({
                      role: "assistant",
                      content: e,
                      tool_calls: r.length > 0 ? r : void 0
                    });
                    break;
                  }
                case "tool":
                  for (const e of i) t ? n.push({
                    role: "function",
                    name: e.toolName,
                    content: "string" == typeof e.result ? e.result : JSON.stringify(e.result)
                  }) : n.push({
                    role: "tool",
                    tool_call_id: e.toolCallId,
                    content: "string" == typeof e.result ? e.result : JSON.stringify(e.result)
                  });
                  break;
                default:
                  throw new Error(`Unsupported role: ${s}`);
              }
              return {
                messages: n,
                warnings: o
              };
            }({
              prompt: t,
              useLegacyFunctionCalling: S,
              systemMessageMode: d5e(this.modelId)
            });
            _.push(...k);
            const T = {
              model: this.modelId,
              logit_bias: this.settings.logitBias,
              logprobs: !0 === this.settings.logprobs || "number" == typeof this.settings.logprobs || void 0,
              top_logprobs: "number" == typeof this.settings.logprobs ? this.settings.logprobs : "boolean" == typeof this.settings.logprobs && this.settings.logprobs ? 0 : void 0,
              user: this.settings.user,
              parallel_tool_calls: this.settings.parallelToolCalls,
              max_tokens: r,
              temperature: n,
              top_p: o,
              frequency_penalty: i,
              presence_penalty: a,
              response_format: "json" === (null == c ? void 0 : c.type) ? this.supportsStructuredOutputs && null != c.schema ? {
                type: "json_schema",
                json_schema: {
                  schema: c.schema,
                  strict: !0,
                  name: null != (p = c.name) ? p : "response",
                  description: c.description
                }
              } : {
                type: "json_object"
              } : void 0,
              stop: l,
              seed: u,
              max_completion_tokens: null == (h = null == d ? void 0 : d.openai) ? void 0 : h.maxCompletionTokens,
              store: null == (m = null == d ? void 0 : d.openai) ? void 0 : m.store,
              metadata: null == (f = null == d ? void 0 : d.openai) ? void 0 : f.metadata,
              prediction: null == (g = null == d ? void 0 : d.openai) ? void 0 : g.prediction,
              reasoning_effort: null != (v = null == (y = null == d ? void 0 : d.openai) ? void 0 : y.reasoningEffort) ? v : this.settings.reasoningEffort,
              messages: x
            };
            switch (u5e(this.modelId) ? (null != T.temperature && (T.temperature = void 0, _.push({
              type: "unsupported-setting",
              setting: "temperature",
              details: "temperature is not supported for reasoning models"
            })), null != T.top_p && (T.top_p = void 0, _.push({
              type: "unsupported-setting",
              setting: "topP",
              details: "topP is not supported for reasoning models"
            })), null != T.frequency_penalty && (T.frequency_penalty = void 0, _.push({
              type: "unsupported-setting",
              setting: "frequencyPenalty",
              details: "frequencyPenalty is not supported for reasoning models"
            })), null != T.presence_penalty && (T.presence_penalty = void 0, _.push({
              type: "unsupported-setting",
              setting: "presencePenalty",
              details: "presencePenalty is not supported for reasoning models"
            })), null != T.logit_bias && (T.logit_bias = void 0, _.push({
              type: "other",
              message: "logitBias is not supported for reasoning models"
            })), null != T.logprobs && (T.logprobs = void 0, _.push({
              type: "other",
              message: "logprobs is not supported for reasoning models"
            })), null != T.top_logprobs && (T.top_logprobs = void 0, _.push({
              type: "other",
              message: "topLogprobs is not supported for reasoning models"
            })), null != T.max_tokens && (null == T.max_completion_tokens && (T.max_completion_tokens = T.max_tokens), T.max_tokens = void 0)) : (this.modelId.startsWith("gpt-4o-search-preview") || this.modelId.startsWith("gpt-4o-mini-search-preview")) && null != T.temperature && (T.temperature = void 0, _.push({
              type: "unsupported-setting",
              setting: "temperature",
              details: "temperature is not supported for the search preview models and has been removed."
            })), b) {
              case "regular":
                {
                  const {
                    tools: t,
                    tool_choice: r,
                    functions: n,
                    function_call: o,
                    toolWarnings: s
                  } = function ({
                    mode: e,
                    useLegacyFunctionCalling: t = !1,
                    structuredOutputs: r
                  }) {
                    var n;
                    const o = (null == (n = e.tools) ? void 0 : n.length) ? e.tools : void 0,
                      s = [];
                    if (null == o) return {
                      tools: void 0,
                      tool_choice: void 0,
                      toolWarnings: s
                    };
                    const i = e.toolChoice;
                    if (t) {
                      const e = [];
                      for (const t of o) "provider-defined" === t.type ? s.push({
                        type: "unsupported-tool",
                        tool: t
                      }) : e.push({
                        name: t.name,
                        description: t.description,
                        parameters: t.parameters
                      });
                      if (null == i) return {
                        functions: e,
                        function_call: void 0,
                        toolWarnings: s
                      };
                      switch (i.type) {
                        case "auto":
                        case "none":
                        case void 0:
                          return {
                            functions: e,
                            function_call: void 0,
                            toolWarnings: s
                          };
                        case "required":
                          throw new Uo({
                            functionality: "useLegacyFunctionCalling and toolChoice: required"
                          });
                        default:
                          return {
                            functions: e,
                            function_call: {
                              name: i.toolName
                            },
                            toolWarnings: s
                          };
                      }
                    }
                    const a = [];
                    for (const e of o) "provider-defined" === e.type ? s.push({
                      type: "unsupported-tool",
                      tool: e
                    }) : a.push({
                      type: "function",
                      function: {
                        name: e.name,
                        description: e.description,
                        parameters: e.parameters,
                        strict: !!r || void 0
                      }
                    });
                    if (null == i) return {
                      tools: a,
                      tool_choice: void 0,
                      toolWarnings: s
                    };
                    const l = i.type;
                    switch (l) {
                      case "auto":
                      case "none":
                      case "required":
                        return {
                          tools: a,
                          tool_choice: l,
                          toolWarnings: s
                        };
                      case "tool":
                        return {
                          tools: a,
                          tool_choice: {
                            type: "function",
                            function: {
                              name: i.toolName
                            }
                          },
                          toolWarnings: s
                        };
                      default:
                        throw new Uo({
                          functionality: `Unsupported tool choice type: ${l}`
                        });
                    }
                  }({
                    mode: e,
                    useLegacyFunctionCalling: S,
                    structuredOutputs: this.supportsStructuredOutputs
                  });
                  return {
                    args: {
                      ...T,
                      tools: t,
                      tool_choice: r,
                      functions: n,
                      function_call: o
                    },
                    warnings: [..._, ...s]
                  };
                }
              case "object-json":
                return {
                  args: {
                    ...T,
                    response_format: this.supportsStructuredOutputs && null != e.schema ? {
                      type: "json_schema",
                      json_schema: {
                        schema: e.schema,
                        strict: !0,
                        name: null != (w = e.name) ? w : "response",
                        description: e.description
                      }
                    } : {
                      type: "json_object"
                    }
                  },
                  warnings: _
                };
              case "object-tool":
                return {
                  args: S ? {
                    ...T,
                    function_call: {
                      name: e.tool.name
                    },
                    functions: [{
                      name: e.tool.name,
                      description: e.tool.description,
                      parameters: e.tool.parameters
                    }]
                  } : {
                    ...T,
                    tool_choice: {
                      type: "function",
                      function: {
                        name: e.tool.name
                      }
                    },
                    tools: [{
                      type: "function",
                      function: {
                        name: e.tool.name,
                        description: e.tool.description,
                        parameters: e.tool.parameters,
                        strict: !!this.supportsStructuredOutputs || void 0
                      }
                    }]
                  },
                  warnings: _
                };
              default:
                throw new Error(`Unsupported type: ${b}`);
            }
          }
          async doGenerate(e) {
            var t, r, n, o, s, i, a, l;
            const {
                args: c,
                warnings: u
              } = this.getArgs(e),
              {
                responseHeaders: d,
                value: p,
                rawValue: h
              } = await ss({
                url: this.config.url({
                  path: "/chat/completions",
                  modelId: this.modelId
                }),
                headers: qo(this.config.headers(), e.headers),
                body: c,
                failedResponseHandler: o5e,
                successfulResponseHandler: us(l5e),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              {
                messages: m,
                ...f
              } = c,
              g = p.choices[0],
              y = null == (t = p.usage) ? void 0 : t.completion_tokens_details,
              v = null == (r = p.usage) ? void 0 : r.prompt_tokens_details,
              w = {
                openai: {}
              };
            return null != (null == y ? void 0 : y.reasoning_tokens) && (w.openai.reasoningTokens = null == y ? void 0 : y.reasoning_tokens), null != (null == y ? void 0 : y.accepted_prediction_tokens) && (w.openai.acceptedPredictionTokens = null == y ? void 0 : y.accepted_prediction_tokens), null != (null == y ? void 0 : y.rejected_prediction_tokens) && (w.openai.rejectedPredictionTokens = null == y ? void 0 : y.rejected_prediction_tokens), null != (null == v ? void 0 : v.cached_tokens) && (w.openai.cachedPromptTokens = null == v ? void 0 : v.cached_tokens), {
              text: null != (n = g.message.content) ? n : void 0,
              toolCalls: this.settings.useLegacyFunctionCalling && g.message.function_call ? [{
                toolCallType: "function",
                toolCallId: Ho(),
                toolName: g.message.function_call.name,
                args: g.message.function_call.arguments
              }] : null == (o = g.message.tool_calls) ? void 0 : o.map(e => {
                var t;
                return {
                  toolCallType: "function",
                  toolCallId: null != (t = e.id) ? t : Ho(),
                  toolName: e.function.name,
                  args: e.function.arguments
                };
              }),
              finishReason: r5e(g.finish_reason),
              usage: {
                promptTokens: null != (i = null == (s = p.usage) ? void 0 : s.prompt_tokens) ? i : NaN,
                completionTokens: null != (l = null == (a = p.usage) ? void 0 : a.completion_tokens) ? l : NaN
              },
              rawCall: {
                rawPrompt: m,
                rawSettings: f
              },
              rawResponse: {
                headers: d,
                body: h
              },
              request: {},
              response: s5e(p),
              warnings: u,
              logprobs: t5e(g.logprobs),
              providerMetadata: w
            };
          }
          async doStream(e) {
            if (this.settings.simulateStreaming) {
              const t = await this.doGenerate(e);
              return {
                stream: new ReadableStream({
                  start(e) {
                    if (e.enqueue({
                      type: "response-metadata",
                      ...t.response
                    }), t.text && e.enqueue({
                      type: "text-delta",
                      textDelta: t.text
                    }), t.toolCalls) for (const r of t.toolCalls) e.enqueue({
                      type: "tool-call-delta",
                      toolCallType: "function",
                      toolCallId: r.toolCallId,
                      toolName: r.toolName,
                      argsTextDelta: r.args
                    }), e.enqueue({
                      type: "tool-call",
                      ...r
                    });
                    e.enqueue({
                      type: "finish",
                      finishReason: t.finishReason,
                      usage: t.usage,
                      logprobs: t.logprobs,
                      providerMetadata: t.providerMetadata
                    }), e.close();
                  }
                }),
                rawCall: t.rawCall,
                rawResponse: t.rawResponse,
                warnings: t.warnings
              };
            }
            const {
                args: t,
                warnings: r
              } = this.getArgs(e),
              n = {
                ...t,
                stream: !0,
                stream_options: "strict" === this.config.compatibility ? {
                  include_usage: !0
                } : void 0
              },
              {
                responseHeaders: o,
                value: s
              } = await ss({
                url: this.config.url({
                  path: "/chat/completions",
                  modelId: this.modelId
                }),
                headers: qo(this.config.headers(), e.headers),
                body: n,
                failedResponseHandler: o5e,
                successfulResponseHandler: cs(c5e),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              {
                messages: i,
                ...a
              } = t,
              l = [];
            let c,
              u = "unknown",
              d = {
                promptTokens: void 0,
                completionTokens: void 0
              },
              p = !0;
            const {
                useLegacyFunctionCalling: h
              } = this.settings,
              m = {
                openai: {}
              };
            return {
              stream: s.pipeThrough(new TransformStream({
                transform(e, t) {
                  var r, n, o, s, i, a, f, g, y, v, w, b;
                  if (!e.success) return u = "error", void t.enqueue({
                    type: "error",
                    error: e.error
                  });
                  const _ = e.value;
                  if ("error" in _) return u = "error", void t.enqueue({
                    type: "error",
                    error: _.error
                  });
                  if (p && (p = !1, t.enqueue({
                    type: "response-metadata",
                    ...s5e(_)
                  })), null != _.usage) {
                    const {
                      prompt_tokens: e,
                      completion_tokens: t,
                      prompt_tokens_details: r,
                      completion_tokens_details: n
                    } = _.usage;
                    d = {
                      promptTokens: null != e ? e : void 0,
                      completionTokens: null != t ? t : void 0
                    }, null != (null == n ? void 0 : n.reasoning_tokens) && (m.openai.reasoningTokens = null == n ? void 0 : n.reasoning_tokens), null != (null == n ? void 0 : n.accepted_prediction_tokens) && (m.openai.acceptedPredictionTokens = null == n ? void 0 : n.accepted_prediction_tokens), null != (null == n ? void 0 : n.rejected_prediction_tokens) && (m.openai.rejectedPredictionTokens = null == n ? void 0 : n.rejected_prediction_tokens), null != (null == r ? void 0 : r.cached_tokens) && (m.openai.cachedPromptTokens = null == r ? void 0 : r.cached_tokens);
                  }
                  const S = _.choices[0];
                  if (null != (null == S ? void 0 : S.finish_reason) && (u = r5e(S.finish_reason)), null == (null == S ? void 0 : S.delta)) return;
                  const x = S.delta;
                  null != x.content && t.enqueue({
                    type: "text-delta",
                    textDelta: x.content
                  });
                  const k = t5e(null == S ? void 0 : S.logprobs);
                  (null == k ? void 0 : k.length) && (void 0 === c && (c = []), c.push(...k));
                  const T = h && null != x.function_call ? [{
                    type: "function",
                    id: Ho(),
                    function: x.function_call,
                    index: 0
                  }] : x.tool_calls;
                  if (null != T) for (const e of T) {
                    const c = e.index;
                    if (null == l[c]) {
                      if ("function" !== e.type) throw new Qn({
                        data: e,
                        message: "Expected 'function' type."
                      });
                      if (null == e.id) throw new Qn({
                        data: e,
                        message: "Expected 'id' to be a string."
                      });
                      if (null == (null == (r = e.function) ? void 0 : r.name)) throw new Qn({
                        data: e,
                        message: "Expected 'function.name' to be a string."
                      });
                      l[c] = {
                        id: e.id,
                        type: "function",
                        function: {
                          name: e.function.name,
                          arguments: null != (n = e.function.arguments) ? n : ""
                        },
                        hasFinished: !1
                      };
                      const a = l[c];
                      null != (null == (o = a.function) ? void 0 : o.name) && null != (null == (s = a.function) ? void 0 : s.arguments) && (a.function.arguments.length > 0 && t.enqueue({
                        type: "tool-call-delta",
                        toolCallType: "function",
                        toolCallId: a.id,
                        toolName: a.function.name,
                        argsTextDelta: a.function.arguments
                      }), rs(a.function.arguments) && (t.enqueue({
                        type: "tool-call",
                        toolCallType: "function",
                        toolCallId: null != (i = a.id) ? i : Ho(),
                        toolName: a.function.name,
                        args: a.function.arguments
                      }), a.hasFinished = !0));
                      continue;
                    }
                    const u = l[c];
                    u.hasFinished || (null != (null == (a = e.function) ? void 0 : a.arguments) && (u.function.arguments += null != (g = null == (f = e.function) ? void 0 : f.arguments) ? g : ""), t.enqueue({
                      type: "tool-call-delta",
                      toolCallType: "function",
                      toolCallId: u.id,
                      toolName: u.function.name,
                      argsTextDelta: null != (y = e.function.arguments) ? y : ""
                    }), null != (null == (v = u.function) ? void 0 : v.name) && null != (null == (w = u.function) ? void 0 : w.arguments) && rs(u.function.arguments) && (t.enqueue({
                      type: "tool-call",
                      toolCallType: "function",
                      toolCallId: null != (b = u.id) ? b : Ho(),
                      toolName: u.function.name,
                      args: u.function.arguments
                    }), u.hasFinished = !0));
                  }
                },
                flush(e) {
                  var t, r;
                  e.enqueue({
                    type: "finish",
                    finishReason: u,
                    logprobs: c,
                    usage: {
                      promptTokens: null != (t = d.promptTokens) ? t : NaN,
                      completionTokens: null != (r = d.completionTokens) ? r : NaN
                    },
                    ...(null != m ? {
                      providerMetadata: m
                    } : {})
                  });
                }
              })),
              rawCall: {
                rawPrompt: i,
                rawSettings: a
              },
              rawResponse: {
                headers: o
              },
              request: {},
              warnings: r
            };
          }
        },
        a5e = ys.Ik({
          prompt_tokens: ys.ai().nullish(),
          completion_tokens: ys.ai().nullish(),
          prompt_tokens_details: ys.Ik({
            cached_tokens: ys.ai().nullish()
          }).nullish(),
          completion_tokens_details: ys.Ik({
            reasoning_tokens: ys.ai().nullish(),
            accepted_prediction_tokens: ys.ai().nullish(),
            rejected_prediction_tokens: ys.ai().nullish()
          }).nullish()
        }).nullish(),
        l5e = ys.Ik({
          id: ys.Yj().nullish(),
          created: ys.ai().nullish(),
          model: ys.Yj().nullish(),
          choices: ys.YO(ys.Ik({
            message: ys.Ik({
              role: ys.eu("assistant").nullish(),
              content: ys.Yj().nullish(),
              function_call: ys.Ik({
                arguments: ys.Yj(),
                name: ys.Yj()
              }).nullish(),
              tool_calls: ys.YO(ys.Ik({
                id: ys.Yj().nullish(),
                type: ys.eu("function"),
                function: ys.Ik({
                  name: ys.Yj(),
                  arguments: ys.Yj()
                })
              })).nullish()
            }),
            index: ys.ai(),
            logprobs: ys.Ik({
              content: ys.YO(ys.Ik({
                token: ys.Yj(),
                logprob: ys.ai(),
                top_logprobs: ys.YO(ys.Ik({
                  token: ys.Yj(),
                  logprob: ys.ai()
                }))
              })).nullable()
            }).nullish(),
            finish_reason: ys.Yj().nullish()
          })),
          usage: a5e
        }),
        c5e = ys.KC([ys.Ik({
          id: ys.Yj().nullish(),
          created: ys.ai().nullish(),
          model: ys.Yj().nullish(),
          choices: ys.YO(ys.Ik({
            delta: ys.Ik({
              role: ys.k5(["assistant"]).nullish(),
              content: ys.Yj().nullish(),
              function_call: ys.Ik({
                name: ys.Yj().optional(),
                arguments: ys.Yj().optional()
              }).nullish(),
              tool_calls: ys.YO(ys.Ik({
                index: ys.ai(),
                id: ys.Yj().nullish(),
                type: ys.eu("function").nullish(),
                function: ys.Ik({
                  name: ys.Yj().nullish(),
                  arguments: ys.Yj().nullish()
                })
              })).nullish()
            }).nullish(),
            logprobs: ys.Ik({
              content: ys.YO(ys.Ik({
                token: ys.Yj(),
                logprob: ys.ai(),
                top_logprobs: ys.YO(ys.Ik({
                  token: ys.Yj(),
                  logprob: ys.ai()
                }))
              })).nullable()
            }).nullish(),
            finish_reason: ys.Yj().nullish(),
            index: ys.ai()
          })),
          usage: a5e
        }), n5e]);
      function u5e(e) {
        return e.startsWith("o");
      }
      function d5e(e) {
        var t, r;
        return u5e(e) ? null != (r = null == (t = p5e[e]) ? void 0 : t.systemMessageMode) ? r : "developer" : "system";
      }
      var p5e = {
        "o1-mini": {
          systemMessageMode: "remove"
        },
        "o1-mini-2024-09-12": {
          systemMessageMode: "remove"
        },
        "o1-preview": {
          systemMessageMode: "remove"
        },
        "o1-preview-2024-09-12": {
          systemMessageMode: "remove"
        },
        o3: {
          systemMessageMode: "developer"
        },
        "o3-2025-04-16": {
          systemMessageMode: "developer"
        },
        "o3-mini": {
          systemMessageMode: "developer"
        },
        "o3-mini-2025-01-31": {
          systemMessageMode: "developer"
        },
        "o4-mini": {
          systemMessageMode: "developer"
        },
        "o4-mini-2025-04-16": {
          systemMessageMode: "developer"
        }
      };
      function h5e(e) {
        return null == e ? void 0 : e.tokens.map((t, r) => ({
          token: t,
          logprob: e.token_logprobs[r],
          topLogprobs: e.top_logprobs ? Object.entries(e.top_logprobs[r]).map(([e, t]) => ({
            token: e,
            logprob: t
          })) : []
        }));
      }